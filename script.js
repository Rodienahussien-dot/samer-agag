const envelopeScreen = document.getElementById("envelopeScreen");

const invitationScreen = document.getElementById("invitationScreen");

const openInvitation = document.getElementById("openInvitation");

const replayButton = document.getElementById("replayButton");

/* فتح الدعوة */

openInvitation.addEventListener("click", function() {

envelopeScreen.hidden = true;

invitationScreen.hidden = false;

window.scrollTo({
    top: 0,
    behavior: "smooth"
});
});

/* إغلاق الدعوة */

replayButton.addEventListener("click", function() {

invitationScreen.hidden = true;

envelopeScreen.hidden = false;

window.scrollTo({
    top: 0,
    behavior: "smooth"
});
});