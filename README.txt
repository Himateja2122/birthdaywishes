SWATHI MULTI-PAGE ROMANTIC WEBSITE

PERSONAL MEDIA INCLUDED
- Five personal photos are stored in the images/ folder and shown in gallery.html.
- The surprise video is stored as surprise-video.mp4.
- On gift.html, clicking the gift opens the surprise section and attempts to play the video.
  If the browser blocks autoplay, the video player is visible and can be started with its Play button.
- No visitor-facing photo, video, or audio upload controls are included.

PAGES
index.html -> gift.html -> gallery.html -> letter.html -> voice.html -> reasons.html -> forever.html

PREVIEW
1. Extract this ZIP.
2. Open index.html in a browser. For best results, use VS Code Live Server.
3. Keep all files and folders together.

DEPLOY TO AZURE STATIC WEB APPS
1. Extract this ZIP.
2. Upload all files and folders from inside the miniproject5 folder into the GitHub repository root.
3. Keep index.html at the repository root.
4. Commit/push to the connected branch and wait for the deployment to succeed.

This is a plain HTML/CSS/JavaScript static site. No backend is required.

VOICE MESSAGE AUDIO
- voice-message.mp3 contains the audio extracted from the additional uploaded video.
- It is embedded on voice.html with a built-in audio player.
- Visitors can play/pause the audio but cannot upload or replace it.

VOICE MESSAGE PLAYBACK FIX
- voice.html now plays voice-message.m4a first and voice-message.mp3 as fallback.
- Keep both audio files in the same folder as voice.html when deploying.
- The audio is extracted from the uploaded video 1000740802.mp4.
- The third gallery photo is displayed without cropping so the face remains visible.
