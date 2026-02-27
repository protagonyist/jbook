import { useTypedSelector } from "./use-typed-selector";


export const useCumulativeCode = (targetCellId: string) => useTypedSelector((state) => {
    const { data, order } = state.cells;
    const showFunction =
        `
              import _React from 'react';
              import _ReactDOM from 'react-dom';
              import { createRoot as _createRoot } from "react-dom/client";
  
              let root = document.querySelector('#root');
              var show = (value) => {
                if (typeof value === 'object') {
                  if (value.$$typeof && value.props) {
                    _createRoot(document.getElementById("root")).render(value);
                    return;
                  }
                  root.innerHTML = JSON.stringify(value);
                  return;
                }
                root.innerHTML = value;
                return;
              }
              `
        ;
    // inserted before all code, to prevent rendering of previous show() calls in empty cells
    const stubShowFunction = `
            var show = (value) => {};
          `;
    return order.slice(
        0, order.indexOf(targetCellId) + 1
    ).filter(
        (cellId) => data[cellId].type === 'code'
    ).reduce(
        (joinedBundle, cellId) =>
            joinedBundle +
            '\n' +
            (cellId === targetCellId ? showFunction + '\n' : "") +
            data[cellId].content,
        stubShowFunction
    )
})