const div = document.getElementById("buttons");
const states = [];
const counter = document.createElement("p");

function update_counter() {
	counter.innerText = `Hit: ${states.filter(e => e).length}/20`;
	document.body.appendChild(counter);
}

(() => {
	let row = document.createElement("tr");
	for (let i = 1; i <= 20; ++i) {
		states[i - 1] = false;
		const td = document.createElement("td");
		const btn = document.createElement("button");
		btn.innerText = i;
		btn.onclick = () => {
			if (btn.className == "done") {
				btn.className = "";
				states[i - 1] = false;
			} else {
				btn.className = "done";
				states[i - 1] = true;
			}
			update_counter();
		};
		td.appendChild(btn);
		row.appendChild(td);
		if (i % 5 == 0) {
			div.appendChild(row);
			row = document.createElement("tr");
		}
	}

	div.appendChild(row);
	document.body.appendChild(counter);
	update_counter();
})();