function Redirect(RedirectTo) {
  switch(RedirectTo){
    case 'PreRpt': window.location.href = "./report-summary/preliminary-report-summary.html";
    break;
    case 'login': window.location.href = "./login.html";
    break;
    case 'reset': window.location.href = "./reset-mail.html";
    break;
    default: window.location.href = "./login.html";
    break;
  }
}

function GetUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('action');
}

function UploadFile(is) {

 var id = is.id.split('-')[1];

 var fileSrc = GetImage(is.files[0].type);
 
 if(fileSrc!="img") {
  $("#OPFile-"+id).attr('src', fileSrc);
 }
 else {
  var tmppath = URL.createObjectURL(is.files[0]);
  var reader = new FileReader();
  reader.readAsDataURL(is.files[0]);
  reader.onload = function () {
   var fileContent = reader.result;
   
   $("#OPFile-"+id).attr('src', fileContent);
  }
  $("#OPLbl-"+id).text(is.files[0].name);
 }

 $("#OPUploadFile-"+id).hide();
 $("#OPDelete-"+id).show();
 $('#OPFile-'+id).show();
}

function DeletePic(idd) {
 var id = idd.split('-')[1];
   $('#OPFile-'+id).attr('src', '../images/file.png');
   $("#OPPic-"+id).val('')
   $("#OPLbl-"+id).text("");
   $("#OPDelete-"+id).hide();
 $("#OPUploadFile-"+id).show();
 $('#OPFile-'+id).hide();
}

function ViewPic(idd) {
 var id = idd.split('-')[1];
   var src = $("#OPFile-"+id).attr('src');
   $("#PhotoViewer").attr('src', src);
}

function GetImage(fileType) {

var imageSrc = "";

  switch(fileType) {
 case "application/pdf":imageSrc = "../images/pdf-icon.png"; break;
 
 case "image/png":imageSrc = "img"; break;
 case "image/gif":imageSrc = "img"; break;
 case "image/ief":imageSrc = "img"; break; 
 case "image/jpeg": imageSrc = "img"; break;
 case "image/pipeg":imageSrc = "img"; break;
 case "image/svg+xml": imageSrc = "img"; break;
 case "image/tiff": imageSrc = "img"; break;
 case "image/tiff": imageSrc = "img"; break;
 case "image/x-icon": imageSrc = "img"; break;
 
 case "application/msword": imageSrc = "../images/word-icon.png";break;
 case "application/vnd.openxmlformats-officedocument.wordprocessingml.document": imageSrc = "../images/word-icon.png";break;
 
 case "application/vnd.ms-excel": imageSrc = "../images/excel-icon.png";break;
 case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": imageSrc = "../images/excel-icon.png";break;
 
 case "text/plain": imageSrc = "../images/file.png"; break;
 
 default:break;
  }
  return imageSrc;
}


function addNewPhoto(idd) { 
  $("#addPhoto-"+idd).hide();
  $("#removePhoto-"+idd).show();
  
 var id = idd + 1;
 var newElem = 
 '<div class="col-md-3 col-sm-12" id="otherPhotos1-'+id+'">'+
 '  <div class="mb-4 customFile">'+
 ' <label  class="form-label w-100">Other Photo</label>'+
 ' <input class="form-control border-0" type="file" id="OPPic-'+id+'"'+
 ' placeholder="List Name" onchange="UploadFile(this);">'+
 ' <label class="d-inline-block">'+
 '   <span>'+
 '  <label for="OPPic-'+id+'">'+
 '    <img id="OPUploadFile-'+id+'" src="../images/file.png" onclick="ViewPic(OP-'+id+');" />'+
 '  </label>'+
 '  <label>'+
 '    <img id="OPFile-'+id+'" src="../images/file.png" onclick="ViewPic(OP-"'+id+');"'+
 '     data-bs-toggle="modal" data-bs-target="#photoModal" style="display: none;"/>'+
 '  </label>'+
 '  <small id="OPLbl-'+id+'"></small>'+
 '   </span>'+
 ' </label>'+
 ' <label class="viewPhotoSpan deleteSpan" onclick="DeletePic(\'OP-'+id+'\');" id="OPDelete-'+id+'">'+
 '   <i class="far fa-trash-alt"></i>'+
 ' </label>'+
 '  </div>'+
 '</div>'+
 '<div class="col-md-8 col-sm-12" id="otherPhotos2-'+id+'">'+
 '  <div class="mb-4">'+
 ' <label for="exampleFormControlInput1" class="form-label">Description</label>'+
 ' <input type="text" class="form-control" id="exampleFormControlInput1">'+
 '  </div>'+
 '</div>'+
 '<div class="col-md-1 col-sm-12" id="otherPhotos3-'+id+'">'+
 '  <div class="mb-4">'+
 ' <button type="button" class="btn btn-info addRemoveBtn" id="addPhoto-'+id+'" onclick="addNewPhoto('+id+');">'+
 '   <i class="fas fa-plus"></i>'+
 ' </button>'+
 ' <button type="button" class="btn btn-info addRemoveBtn" id="removePhoto-'+id+'" onclick="removePhotoFunc('+id+');"'+
 ' style="display: none;" onclick="addNewPhoto('+id+');">'+
 '   <i class="fas fa-minus"></i>'+
 ' </button>'+
 '  </div>'+
 '</div>';

 $('#otherPhotos3-'+idd).after(newElem);
}

function removePhotoFunc(id) {
  $('#otherPhotos1-'+id).remove();
  $('#otherPhotos2-'+id).remove();
  $('#otherPhotos3-'+id).remove();
}