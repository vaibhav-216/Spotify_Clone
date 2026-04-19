
// initilize the variables
let audioIndex = 0;
let audioElement = new Audio('C:\Users\Kumar Luv\Desktop\Projects\Spotify clone\SONG.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressbar = document.getElementById('myProgressbar');
let songs = [
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Desktop\Projects\Spotify clone\SONG.mp3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
    {songName: "Ishq", filePath: "C:\Users\Kumar Luv\Downloads\SONG.MP3", coverPath: "covers/1.jpg"},
]
// audioElement.play();


//handle play/pause click
masterPlay.addEventListener('click', () =>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
    }
})
//Listen to events
myProgressbar.addEventListener('timeupdate', () =>{
   console.log("timeupdate");
})
