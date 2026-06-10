const div1 = document.getElementById("notcheck");
const div2 = document.getElementById("target");
const dragElement = document.getElementById("food");
const dragElement1 = document.getElementById("Gaming");
const foodid = document.getElementById("foodid");

dragElement.addEventListener("dragstart", drag);
dragElement1.addEventListener("dragstart", drag);
div1.addEventListener("dragover", allowDrop);
div2.addEventListener("dragover", allowDrop);
div1.addEventListener("drop", drop);
div2.addEventListener("drop", drop);

function allowDrop(allowDropEvent) {
	allowDropEvent.preventDefault();
}

function drag(dragEvent) {
	dragEvent.dataTransfer.setData("text", dragEvent.target.id);
}

function drop(dropEvent) {
	dropEvent.preventDefault();
	const data = dropEvent.dataTransfer.getData("text");
	dropEvent.target.appendChild(document.getElementById(data));
	dragElement.style.color = "black";
	foodid.checked = true;
}
function drop(dropEvent) {
	dropEvent.preventDefault();
	const data = dropEvent.dataTransfer.getData("text");
	dropEvent.target.appendChild(document.getElementById(data));
	dragElement1.style.color = "black";
	dragElement1.checked = true;
}
