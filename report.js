const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

const data = [50, 80, 60, 100, 120, 90]; // sample monthly growth
const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

function drawChart() {
    const barWidth = 70;
    let x = 40;

    ctx.fillStyle = "#4A90E2";
    data.forEach((value, index) => {
        ctx.fillRect(x, canvas.height - value, barWidth, value);
        ctx.fillStyle = "black";
        ctx.fillText(labels[index], x + 20, canvas.height - 5);
        ctx.fillStyle = "#4A90E2";
        x += 90;
    });
}

drawChart();
