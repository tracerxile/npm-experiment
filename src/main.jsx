import Plotly from "plotly.js-dist-min";

const root = document.getElementById("root");
// Plotly.newPlot(
//   root,
//   [
//     {
//       x: [1, 2, 3, 4, 5, 6, 7],
//       y: [1, 2, 4, 8, 16, 8, 2],
//     },
//   ],
//   {
//     margin: { t: 0 },
//   },
// );

var data = [{
  values: [65, 26, 19, 10],
  labels: ['Youth', 'Students', 'Families', 'Others'],
  type: 'pie'
}];

var layout = {
  height: 400,
  width: 500
};

Plotly.newPlot(root, data, layout);
