---
sidebar_position: 1
---

# Chapter 4.1: Giving Your Robot an Ear with Whisper

For decades, human-robot interaction has been dominated by keyboards, joysticks, and graphical interfaces. To create truly collaborative robots, we need a more natural interface: **voice**. By giving our robot the ability to understand spoken language, we can move from programming it to commanding it. This chapter marks a major step in our journey: integrating advanced AI models directly into our ROS 2 ecosystem.

Our tool for this task is **OpenAI's Whisper**, a state-of-the-art automatic speech recognition (ASR) system. Whisper is trained on a massive and diverse dataset of audio, enabling it to perform robust transcription of spoken language with high accuracy, even in the presence of background noise or accents.

## Step 1: Installing Whisper

Whisper is a Python package and can be installed using `pip`. It also requires the command-line tool `ffmpeg` to be installed on your system for audio processing.

First, let's install `ffmpeg`. On Ubuntu, this is straightforward:

```bash
sudo apt update && sudo apt install ffmpeg
```

Next, install the Whisper Python package. We will also install `sounddevice` and `scipy` which will allow us to easily record audio from a microphone.

```bash
pip install openai-whisper sounddevice scipy
```

Whisper comes in several model sizes, each offering a different trade-off between speed and accuracy. The available models are `tiny`, `base`, `small`, `medium`, and `large`. For our purposes, the `base` model provides a good balance and will be sufficient for most use cases without requiring a high-end GPU. The first time you use a model, Whisper will automatically download it and cache it on your system.

## Step 2: A Python Example for Transcription

Now that Whisper is installed, let's write a Python script that can record a short clip of audio from a microphone and then use Whisper to transcribe it. This script will not be a ROS 2 node yet; we will first focus on the core logic of using Whisper.

```python
#
# A script to record audio and transcribe it using Whisper.
#

import whisper
import sounddevice as sd
from scipy.io.wavfile import write
import os

# --- Configuration ---
MODEL_SIZE = "base"      # "tiny", "base", "small", "medium", "large"
RECORD_SECONDS = 5       # Duration of the recording in seconds
SAMPLE_RATE = 16000      # Whisper works best with 16kHz audio
OUTPUT_FILENAME = "temp_audio.wav"

def record_audio():
    """Records audio from the default microphone."""
    print(f"Recording for {RECORD_SECONDS} seconds...")
    
    # Record audio data
    recording = sd.rec(int(RECORD_SECONDS * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1)
    
    # Wait for the recording to finish
    sd.wait()
    
    # Save the recording to a WAV file
    write(OUTPUT_FILENAME, SAMPLE_RATE, recording)
    print(f"Audio saved to {OUTPUT_FILENAME}")
    return OUTPUT_FILENAME

def transcribe_audio(audio_path):
    """Transcribes the given audio file using Whisper."""
    print("Loading Whisper model...")
    # Load the specified Whisper model
    model = whisper.load_model(MODEL_SIZE)
    
    print("Transcribing audio...")
    # Transcribe the audio file
    result = model.transcribe(audio_path)
    
    # Clean up the temporary audio file
    os.remove(audio_path)
    
    # Return the transcribed text
    return result["text"]

def main():
    # 1. Record audio from the microphone
    audio_file = record_audio()
    
    # 2. Transcribe the recorded audio
    transcribed_text = transcribe_audio(audio_file)
    
    # 3. Print the result
    print("\n--- Transcription ---")
    print(transcribed_text)
    print("---------------------\\n")

if __name__ == '__main__':
    main()
```

### How It Works:

1.  **`record_audio()`**: This function uses the `sounddevice` library to capture audio from your system\'s default microphone for a specified duration and at a specific sample rate. It then saves the recorded audio as a temporary WAV file using `scipy`.
2.  **`transcribe_audio()`**: This is the core of our script. It first loads the specified Whisper model into memory. Then, it calls `model.transcribe()`, passing the path to our audio file. Whisper handles all the complex processing and returns a dictionary containing the transcribed text. We then clean up by deleting the temporary audio file.
3.  **`main()`**: The main function orchestrates the process, calling the recording function first and then passing the resulting file path to the transcription function.

To run this script, save it as `transcribe.py` and execute it from your terminal. After you see the "Recording..." message, speak a phrase like "Hello robot, please go to the kitchen." After five seconds, the script will process the audio and print the transcribed text.

This script forms the foundation of our voice command system. In the next sections, we will see how to integrate this logic into a ROS 2 node and connect its output to a large language model to turn spoken words into robot actions.