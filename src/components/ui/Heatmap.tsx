import clsx from "clsx";
import React from "react";

interface IHeatMapProps {
  yAxis: string[];
  xAxis: string[];
  data: number[][];
}

const Heatmap = (props: IHeatMapProps) => {
  const { data, xAxis, yAxis } = props;
  const cols = xAxis.length;
  const rows = yAxis.length;
  const mat = Array(rows + 1)
    .fill(0)
    .map(() => Array(cols + 1).fill(0));
  return (
    <div
      className=" grid w-fit gap-2 items-center "
      style={{
        gridTemplateColumns: `auto repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows + 1}, 1fr)`,
      }}
    >
      {mat.map((row, rowIndex) =>
        row.map((col, colIndex) =>
          rowIndex === rows && colIndex !== 0 ? (
            <div key={`${col}-${colIndex}`} className="w-fit text-gray-700">
              {xAxis[colIndex - 1]}
            </div>
          ) : colIndex === 0 ? (
            <div key={`${col}-${colIndex}`} className="w-fit text-gray-700">
              {yAxis[rowIndex]}
            </div>
          ) : (
            <div
              key={`${col}-${colIndex}`}
              className={clsx(
                {
                  "bg-green-100": data[rowIndex][colIndex - 1] === 0,
                  "bg-green-200": data[rowIndex][colIndex - 1] > 0,
                  "bg-green-300": data[rowIndex][colIndex - 1] > 1,
                  "bg-green-400": data[rowIndex][colIndex - 1] > 2,
                  "bg-green-500": data[rowIndex][colIndex - 1] > 3,
                },
                "w-10 h-10 rounded-md"
              )}
            ></div>
          )
        )
      )}
    </div>
  );
};

export default Heatmap;
