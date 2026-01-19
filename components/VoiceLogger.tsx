import React, { useState, useEffect, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { FoodItem } from '../types';

interface VoiceLoggerProps {
  onLogSuccess: (items: Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]) => void;
}

interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}

type LanguageMode = 'AUTO' | 'EN' | 'HI';

const VoiceLogger: React.FC<VoiceLoggerProps> = ({ onLogSuccess }) => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognitionInstance, setRecognitionInstance] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<LanguageMode>('AUTO');
  
  // Checklist State
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingItems, setPendingItems] = useState<Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  // Auto-Silence Timer
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const SILENCE_DURATION = 1500; // 1.5 seconds

  useEffect(() => {
    const { webkitSpeechRecognition, SpeechRecognition } = window as unknown as IWindow;
    const Recognition = SpeechRecognition || webkitSpeechRecognition;

    if (Recognition) {
      const recognition = new Recognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = mode === 'EN' ? 'en-IN' : 'hi-IN';

      recognition.onstart = () => setIsListening(true);
      
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          interimTranscript += event.results[i][0].transcript;
        }
        setTranscript(interimTranscript);

        // Reset Silence Timer on every new word
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        
        silenceTimerRef.current = setTimeout(() => {
            if (interimTranscript.trim().length > 0) {
                // Auto-stop after silence
                recognition.stop();
            }
        }, SILENCE_DURATION);
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed') {
            alert("Microphone access is required.");
            setIsListening(false);
            setIsOpen(false);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        
        // Auto-process if we have text
        // We use a small timeout to let state update from onresult finish
        setTimeout(() => {
            setTranscript(prev => {
                if (prev.length > 1) {
                    handleProcess(prev);
                } else if (!showConfirmation) {
                    // Only close if we are not already showing confirmation 
                    // (prevent double close issues)
                    // setIsOpen(false); 
                }
                return prev;
            });
        }, 200);
      };

      setRecognitionInstance(recognition);
    }
  }, [mode]);

  const startListening = () => {
    setIsOpen(true);
    setShowConfirmation(false);
    setIsEditing(false);
    setPendingItems([]);
    setTranscript('');
    setTimeout(() => recognitionInstance?.start(), 100);
  };

  const stopListening = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    recognitionInstance?.stop();
  };

  const handleProcess = async (textToProcess: string) => {
    if (!textToProcess.trim()) return;
    
    setIsProcessing(true);
    try {
      const items = await geminiService.parseFoodLog(textToProcess);
      setPendingItems(items);
      setShowConfirmation(true);
    } catch (e) {
      console.error(e);
      alert("Something went wrong. Please try again.");
      setIsOpen(false);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirm = () => {
    onLogSuccess(pendingItems);
    setIsOpen(false);
    setShowConfirmation(false);
    setPendingItems([]);
  };

  const handleUpdateItem = (index: number, field: string, value: string | number) => {
    const updated = [...pendingItems];
    updated[index] = { ...updated[index], [field]: value };
    setPendingItems(updated);
  };

  return (
    <>
      {/* Floating Trigger */}
      {!isOpen && (
        <button
            onClick={startListening}
            className="group flex items-center gap-3 bg-stone-900 text-white pl-6 pr-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all duration-300 z-50"
        >
            <div className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center group-hover:bg-stone-700 transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                    <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                    <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.75 6.75 0 01-6 6.75v2.25h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.25A6.75 6.75 0 015.25 12.75v-1.5a.75.75 0 01.75-.75z" />
                </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">Log Meal</span>
        </button>
      )}

      {/* Main Overlay */}
      <div className={`fixed inset-0 z-[60] flex items-end justify-center transition-all duration-500 ${isOpen ? 'bg-black/30 backdrop-blur-sm pointer-events-auto' : 'bg-transparent pointer-events-none opacity-0'}`}>
         
         <div className={`w-full max-w-lg bg-white rounded-t-[2.5rem] shadow-2xl transition-transform duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
            
            {/* Header / Dragger */}
            <div className="pt-4 pb-2 flex justify-center cursor-pointer" onClick={() => setIsOpen(false)}>
                <div className="w-12 h-1.5 bg-stone-200 rounded-full"></div>
            </div>

            {/* Content Area */}
            <div className="px-8 pb-10">
                
                {/* 1. CONFIRMATION VIEW (CHECKLIST) */}
                {showConfirmation ? (
                   <div className="animate-fade-in">
                      <div className="flex justify-between items-center mb-6">
                          <h3 className="text-2xl font-bold text-stone-900">Checklist</h3>
                          <button 
                             onClick={() => setIsEditing(!isEditing)}
                             className="text-stone-500 text-sm font-semibold underline decoration-stone-300 underline-offset-4"
                          >
                             {isEditing ? 'Done Editing' : 'Edit'}
                          </button>
                      </div>

                      <div className="space-y-4 mb-8 max-h-[50vh] overflow-y-auto no-scrollbar">
                         {pendingItems.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                               <div className="text-3xl">{item.emoji}</div>
                               <div className="flex-1">
                                  {isEditing ? (
                                      <input 
                                        value={item.name} 
                                        onChange={(e) => handleUpdateItem(idx, 'name', e.target.value)}
                                        className="w-full bg-white border border-stone-200 rounded p-1 mb-1 text-stone-900 font-bold"
                                      />
                                  ) : (
                                      <h4 className="font-bold text-stone-900 text-lg capitalize">{item.name}</h4>
                                  )}
                                  
                                  {isEditing ? (
                                      <input 
                                        value={item.quantity} 
                                        onChange={(e) => handleUpdateItem(idx, 'quantity', e.target.value)}
                                        className="w-full bg-white border border-stone-200 rounded p-1 text-xs text-stone-500"
                                      />
                                  ) : (
                                      <p className="text-stone-500 text-sm">{item.quantity} • {item.calories} kcal</p>
                                  )}
                               </div>
                               {!isEditing && (
                                   <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-emerald-600">
                                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                       </svg>
                                   </div>
                               )}
                            </div>
                         ))}
                      </div>

                      <div className="flex gap-3">
                         <button 
                            onClick={() => { setShowConfirmation(false); startListening(); }}
                            className="flex-1 py-4 rounded-2xl border border-stone-200 text-stone-600 font-bold hover:bg-stone-50"
                         >
                            Retry
                         </button>
                         <button 
                            onClick={handleConfirm}
                            className="flex-[2] py-4 rounded-2xl bg-stone-900 text-white font-bold shadow-xl shadow-stone-900/20"
                         >
                            Done
                         </button>
                      </div>
                   </div>

                ) : (
                   /* 2. LISTENING VIEW */
                   <div className="flex flex-col items-center">
                      
                      {/* Mode Toggle */}
                      <div className="flex bg-stone-100 p-1 rounded-full mb-8">
                          <button onClick={() => setMode('AUTO')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${mode === 'AUTO' ? 'bg-white shadow text-stone-900' : 'text-stone-400'}`}>Auto</button>
                          <button onClick={() => setMode('HI')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${mode === 'HI' ? 'bg-white shadow text-stone-900' : 'text-stone-400'}`}>Hindi</button>
                          <button onClick={() => setMode('EN')} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${mode === 'EN' ? 'bg-white shadow text-stone-900' : 'text-stone-400'}`}>English</button>
                      </div>

                      {/* Visualizer */}
                      <div className="mb-6 relative">
                          {isProcessing ? (
                             <div className="w-20 h-20 border-4 border-stone-100 border-t-stone-800 rounded-full animate-spin"></div>
                          ) : (
                             <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${isListening ? 'bg-red-50 text-red-500 scale-110' : 'bg-stone-100 text-stone-400'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                    <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                                    <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.75 6.75 0 01-6 6.75v2.25h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.25A6.75 6.75 0 015.25 12.75v-1.5a.75.75 0 01.75-.75z" />
                                </svg>
                                {isListening && (
                                   <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-20"></div>
                                )}
                             </div>
                          )}
                      </div>

                      {/* Status Text */}
                      <p className="text-stone-400 text-sm font-bold uppercase tracking-widest mb-4">
                         {isProcessing ? 'Processing...' : isListening ? 'Listening...' : 'Ready'}
                      </p>

                      {/* Transcript with Large Hindi Font Support */}
                      <div className="w-full text-center mb-8 min-h-[5rem]">
                         <p className="text-3xl font-medium text-stone-900 leading-relaxed break-words">
                            {transcript || <span className="text-stone-300">...</span>}
                         </p>
                      </div>

                      {/* Cancel */}
                      <button 
                          onClick={() => { stopListening(); setIsOpen(false); }}
                          className="text-stone-400 font-semibold text-sm hover:text-stone-600"
                      >
                          Cancel
                      </button>
                   </div>
                )}
            </div>
         </div>
      </div>
    </>
  );
};

export default VoiceLogger;