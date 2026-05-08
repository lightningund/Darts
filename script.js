const div = document.getElementById("buttons");
(() => {
	let row = document.createElement("tr");
	for (let i = 1; i <= 20; ++i) {
		const td = document.createElement("td");
		const btn = document.createElement("button");
		btn.innerText = i;
		const label = document.createElement("p");
		label.innerText = "X";
		btn.onclick = () => {
			label.innerText = "O";
		};
		td.appendChild(btn);
		td.appendChild(label);
		row.appendChild(td);
		if (i % 5 == 0) {
			div.appendChild(row);
			row = document.createElement("tr");
		}
	}
	div.appendChild(row);
})();