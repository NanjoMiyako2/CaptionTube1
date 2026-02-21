// IFrame Player API の読み込み
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

var ytPlayer;
var loopFlg = false;
var MaxPlaySecond = 5400;
var CurrentSecond = 0;
var SetFlg = false;

DisplayDataImportFlg();

// YouTubeの埋め込み
function onYouTubeIframeAPIReady() {
	ytPlayer = new YT.Player(
		'sample', // 埋め込む場所の指定
		{
			width: 600, // プレーヤーの幅
			height: 200, // プレーヤーの高さ

			
		    playerVars: {
		      'playlist': 'fzggZEE5XKM'
		    },
    
			// イベントの設定
			events: {
				'onReady': onPlayerReady, // プレーヤーの準備ができたときに実行
				'onStateChange': onPlayerStateChange // プレーヤーの状態が変更されたときに実行
			}
			
		}
	);
}

var playUrls = "";
var lines = "";
var playListString = "";

var playerReady = false;

// プレーヤーの準備ができたとき
function onPlayerReady(event) {
	playerReady = true;
	
	// 動画再生
	//event.target.playVideo();
}



var g_TimeAndCaption1Data =[]
var g_TimeAndCaption2Data =[]
var g_TimeAndCaption3Data =[]
var g_TimeAndCaption4Data =[]
var g_TimeAndCaption5Data =[]

var TimeAndCaption1DataImportFlg = false


function ImportTimeAndCaption1Data(){
      var fileRef = document.getElementById('fileOfTimeAndCaption1');
      var fileRef2 = document.getElementById('fileOfTimeAndCaption2');  
      var fileRef3 = document.getElementById('fileOfTimeAndCaption3');
      var fileRef4 = document.getElementById('fileOfTimeAndCaption4');
      var fileRef5 = document.getElementById('fileOfTimeAndCaption5');
                     
	  var content;
	  
      if (1 <= fileRef.files.length) {
			var reader1 = new FileReader();
			//ファイル読み出し完了後の処理を記述
			reader1.onload = function (theFile) {
			var content = theFile.target.result;
			g_TimeAndCaption1Data = content.split(/\n/);
			TimeAndCaption1DataImportFlg = true;
			DisplayDataImportFlg();
			currentCap1Idx = 0;
			}

        }
        
      if (1 <= fileRef2.files.length) {
			var reader2 = new FileReader();
			//ファイル読み出し完了後の処理を記述
			reader2.onload = function (theFile) {
			var content = theFile.target.result;
			g_TimeAndCaption2Data = content.split(/\n/);
			currentCap2Idx = 0;
			}

        }
        
      if (1 <= fileRef3.files.length) {
			var reader3 = new FileReader();
			//ファイル読み出し完了後の処理を記述
			reader3.onload = function (theFile) {
			var content = theFile.target.result;
			g_TimeAndCaption3Data = content.split(/\n/);
			currentCap3Idx = 0;
			}

        }
        
      if (1 <= fileRef4.files.length) {
			var reader4 = new FileReader();
			//ファイル読み出し完了後の処理を記述
			reader4.onload = function (theFile) {
			var content = theFile.target.result;
			g_TimeAndCaption4Data = content.split(/\n/);
			currentCap4Idx = 0;
			}

        }

      if (1 <= fileRef5.files.length) {
			var reader5 = new FileReader();
			//ファイル読み出し完了後の処理を記述
			reader5.onload = function (theFile) {
			var content = theFile.target.result;
			g_TimeAndCaption5Data = content.split(/\n/);
			currentCap5Idx = 0;
			}

        }


		//ファイル読み出し
        reader1.readAsText(fileRef.files[0], "utf-8");
        reader2.readAsText(fileRef2.files[0], "utf-8");
        reader3.readAsText(fileRef3.files[0], "utf-8");
        reader4.readAsText(fileRef4.files[0], "utf-8");
        reader5.readAsText(fileRef5.files[0], "utf-8");
      
}

var g_reader2 = new FileReader();
var g_File;
var fileElem = document.getElementById("fileOfTimeAndCaption1");
fileElem.onchange = function(event) {
    g_File = event.target.files[0];
};


var currentCap1Idx;
var currentCap2Idx;
var currentCap3Idx;
var currentCap4Idx;
var currentCap5Idx;


function ChangeCap1(){
	var cmd1, sec1, imgURL;
	
	
	for(currentCap1Idx = 0; currentCap1Idx < Math.min(g_TimeAndCaption1Data.length, 9999); currentCap1Idx++){
		//alert(g_TimeAndCaption1Data[currentCap1Idx]);
		cmd1 = g_TimeAndCaption1Data[currentCap1Idx].split(',')
		sec1 = cmd1[0]
		sec2 = sec1 - 2.0;
		
		var currentTime = ytPlayer.getCurrentTime();
		if(currentTime >= sec2 && currentTime <= sec1){
			currentCap1Idx++;
			capText1 = cmd1[1]
			SetCap1(capText1)
		}
	}
	
	for(currentCap2Idx = 0; currentCap2Idx < Math.min(g_TimeAndCaption2Data.length, 9999); currentCap2Idx++){
		cmd1 = g_TimeAndCaption2Data[currentCap2Idx].split(',')
		sec1 = cmd1[0]
		sec2 = sec1 - 2.0;
		
		var currentTime = ytPlayer.getCurrentTime();
		if(currentTime >= sec2 && currentTime <= sec1){
			currentCap2Idx++;
			capText2 = cmd1[1]
			SetCap2(capText2)
		}
	}
	
	for(currentCap3Idx = 0; currentCap3Idx < Math.min(g_TimeAndCaption3Data.length, 9999); currentCap3Idx++){
		cmd1 = g_TimeAndCaption3Data[currentCap3Idx].split(',')
		sec1 = cmd1[0]
		sec2 = sec1 - 2.0;
		
		var currentTime = ytPlayer.getCurrentTime();
		if(currentTime >= sec2 && currentTime <= sec1){
			currentCap3Idx++;
			capText3 = cmd1[1]
			SetCap3(capText3)
		}
	}
	
	for(currentCap4Idx = 0; currentCap4Idx < Math.min(g_TimeAndCaption4Data.length, 9999); currentCap4Idx++){
		cmd1 = g_TimeAndCaption4Data[currentCap4Idx].split(',')
		sec1 = cmd1[0]
		sec2 = sec1 - 2.0;
		
		var currentTime = ytPlayer.getCurrentTime();
		if(currentTime >= sec2 && currentTime <= sec1){
			currentCap4Idx++;
			capText4 = cmd1[1]
			SetCap4(capText4)
		}
	}
	
	for(currentCap5Idx = 0; currentCap5Idx < Math.min(g_TimeAndCaption5Data.length, 9999); currentCap5Idx++){
		cmd1 = g_TimeAndCaption5Data[currentCap5Idx].split(',')
		sec1 = cmd1[0]
		sec2 = sec1 - 2.0;
		
		var currentTime = ytPlayer.getCurrentTime();
		if(currentTime >= sec2 && currentTime <= sec1){
			currentCap5Idx++;
			capText5 = cmd1[1]
			SetCap5(capText5)
		}
	}
	
	
	setTimeout(function() {
	    ChangeCap1();
	}, 1000);

}

// 4. 再生中（1）にスクリプトを実行する関数
function onPlayerStateChange(event) {
  if (event.data == YT.PlayerState.PLAYING) {
    
    // 例: 特定のタイミングで実行したい処理
    	ChangeCap1();

  }
}

function SetCap1(capText1){
	spanElem = document.getElementById("capSpan1");
	spanElem.innerHTML = capText1;

}

function SetCap2(capText2){
	spanElem = document.getElementById("capSpan2");
	spanElem.innerHTML = capText2;

}

function SetCap3(capText3){
	spanElem = document.getElementById("capSpan3");
	spanElem.innerHTML = capText3;

}

function SetCap4(capText4){
	spanElem = document.getElementById("capSpan4");
	spanElem.innerHTML = capText4;

}

function SetCap5(capText5){
	spanElem = document.getElementById("capSpan5");
	spanElem.innerHTML = capText5;

}

g_text1 = 'test100'
function test1(){
	spanElem = document.getElementById("capSpan1");
	spanElem.innerHTML = 'test Text'
	
	alert(g_text1);
	
	setTimeout(function() {
	    test1();
	}, 1000);
	
}
function Play2(){
	ChangeCap1()
	
	CurrentSecond++;
	if(CurrentSecond < MaxPlaySecond && SetFlg == true){
		setTimeout(function() {
		    alert('Hello');
		    ChangeCap1();
		}, 1000);
		}
}
function SetPlayId(){
		var playID = document.getElementById("saiseiID").value;
		
        ytPlayer.cuePlaylist({
            'playlist': playID
        });

        SetFlg = true;
        
}

function UnSetPlayId(){
	SetFlg	= false;
}

function DisplayDataImportFlg(){
	var spanElem;
	
	spanElem = document.getElementById("ImportTimeAndCaption1DataFlgSpan");
	if(TimeAndCaption1DataImportFlg == true){
		spanElem.innerHTML = "時間別字幕リストデータ：インポート済み"
	}else{
		spanElem.innerHTML = "時間別字幕リストデータ：インポート未完了"
	}	
}

