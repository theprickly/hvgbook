if (document.getSelection)
	{
	selection = document.getSelection();
	}

function reg() {window.open("register.php", "register", "width=600,height=650,status=no,toolbar=no,menubar=no,top=50,left=50,location=no, scrollbars=no,resizable=yes");
}
function av() {window.open("avatar.php", "avatar", "width=600, height=400,status=no,toolbar=no,menubar=no,top=50,left=50,scrollbars=no, location=no,resizable=yes");
}
function rec() {window.open("recall.php", "recall", "width=500, height=280,status=no,toolbar=no,menubar=no,top=50,left=50,scrollbars=no, location=no,resizable=yes");
}
function ed(id) {window.open("edit.php?"+id, "edit", "width=1000, height=450,status=no,toolbar=no,menubar=no,top=50,left=50,scrollbars=no, location=no, resizable=yes");
}
function sh(id) {window.open("info.php?"+id, "register", "width=1000,height=450,status=no,toolbar=no,menubar=no,top=50,left=50,location=no, scrollbars=no, resizable=yes");
}
function cp() {window.open("chpass.php", "newpass", "width=450, height=230,status=no,toolbar=no,menubar=no,top=50,left=50,scrollbars=no, location=no,resizable=yes");
}
function smwin() {window.open("sml1.html", "smiles", "width=800,height=520,status=no,toolbar=no,menubar=no,top=50,left=50,location=no, scrollbars=no, resizable=yes");
}

function put(a)
	{
	document.mesform.msg.value+=a;
	}

function add_sm(id)
	{
	window.opener.put(" {:sm"+id+":} ");
	window.self.focus();
	}

function add_img(){var URL = prompt("¬ведите адрес картинки, начина€ с \"http\" и без пробелов,\n дл€ отображени€ картинки у  ¬ас должен быть соответствующий ранг.","");
if (!URL||(URL.lastIndexOf('http',0)==-1)||(URL.indexOf(' ') != -1)) {alert('ќшиблись при вводе адреса!'); return;}
put("[IMG]"+URL+"[/IMG]");}

function add_img_url()
{var URL = prompt("¬ведите ссылку, с http или www без пробелов","");
if (!URL||((URL.lastIndexOf('http://',0)==-1)&&(URL.lastIndexOf('www',0)==-1)&&(URL.lastIndexOf('https://',0)==-1))||(URL.indexOf(' ') != -1)) {alert('ќшиблись при вводе ссылки!'); return;}
var im = prompt("¬ведите адрес картинки, начина€ с \"http\" и без пробелов,\n дл€ отображени€ картинки у ¬ас должен быть соответствующий ранг.","");
if (!im||((im.lastIndexOf('http://',0)==-1)&&(im.lastIndexOf('www',0)==-1)&&(im.lastIndexOf('https://',0)==-1))||(im.indexOf(' ') != -1)) {alert('ќшиблись при вводе текста ссылки!'); return;}
put("[URL="+URL+"][IMG]"+im+"[/IMG][/URL]");
}

function add_url(){var URL = prompt("¬ведите ссылку, начина€ с \"http\" или \"www\" без пробелов","");
if (!URL||((URL.lastIndexOf('http://',0)==-1)&&(URL.lastIndexOf('www',0)==-1)&&(URL.lastIndexOf('https://',0)==-1))||(URL.indexOf(' ') != -1)) {alert('ќшиблись при вводе ссылки!'); return;}
var nm = prompt("¬ведите текст ссылки без пробела в начале. ¬водить текст об€зательно","");
if (!nm||nm.lastIndexOf(' ',0)!=-1) {alert('ќшиблись при вводе текста ссылки!'); return;}
put("[URL="+URL+"]"+nm+"[/URL]");}

function tag1(tg1, tg2)
	{
	var messageField = document.mesform.msg;
	var selStart = messageField.selectionStart;
	var selEnd = messageField.selectionEnd;
	var MsgVal = messageField.value;
	var text = new String();
	var step = new Number();
	messageField.focus();
	if(selStart || messageField.selectionStart == '0')
			{
			step = tg1.length + tg2.length;
			text = MsgVal.substring(0, selStart) + tg1;
			text += MsgVal.substring(selStart, selEnd) + tg2;
			text += MsgVal.substring(selEnd, MsgVal.length);
			messageField.value = text;
			messageField.selectionStart = selStart + selEnd + step;
			messageField.selectionEnd = selEnd + step;
			}
	}

function tgs(s,t1,t2)
	{
	if ((s != "")&&(document.mesform.msg.selectionStart == document.mesform.msg.selectionEnd))
		{
		ins = t1 + s + t2;
		document.mesform.msg.focus();
		document.mesform.msg.value += ins;
		document.mesform.msg.focus();
		} 
	else
		{
		tag1(t1, t2);
		}
	}

function add_smm(id)
	{
	tag1(" "+id+" ",'');
	}

function ib(id)
	{
	put("[B]"+id+"[/B]");
	}

function qt(s,n){
if (s == "")  { alert("ƒл€ вставки цитаты нужно выделить текст мышью.");} 
else {
ins = "[Q][B]"+ n+"[/B]:\n" + s + "[/Q] ";
document.mesform.msg.focus();
document.mesform.msg.value += ins;
document.mesform.msg.focus();
}}