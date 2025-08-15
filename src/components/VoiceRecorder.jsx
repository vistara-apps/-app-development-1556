import React, { useState, useRef } from 'react'
import { Mic, MicOff, Square } from 'lucide-react'
import { transcribeAudio } from '../lib/openai'
import toast from 'react-hot-toast'

const VoiceRecorder = ({ onTranscription, className = '' }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      chunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' })
        setIsProcessing(true)
        
        try {
          const transcription = await transcribeAudio(audioBlob)
          onTranscription(transcription)
          toast.success('Voice transcribed successfully!')
        } catch (error) {
          toast.error('Failed to transcribe audio')
        } finally {
          setIsProcessing(false)
        }

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
      toast.success('Recording started...')
    } catch (error) {
      toast.error('Failed to access microphone')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {!isRecording ? (
        <button
          onClick={startRecording}
          disabled={isProcessing}
          className="flex items-center space-x-2 btn-primary disabled:opacity-50"
        >
          <Mic className="w-4 h-4" />
          <span>{isProcessing ? 'Processing...' : 'Start Recording'}</span>
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition-colors"
        >
          <Square className="w-4 h-4" />
          <span>Stop Recording</span>
        </button>
      )}
      
      {isRecording && (
        <div className="flex items-center space-x-2 text-red-500">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm">Recording...</span>
        </div>
      )}
    </div>
  )
}

export default VoiceRecorder