import { ResizableBox } from "react-resizable";
import './resizable.css'
import { useEffect, useState } from "react";


interface ResizableProps {
    direction: "horizontal" | "vertical";
    children?: React.ReactNode;
}


const Resizable: React.FC<ResizableProps> = ({ direction, children }) => {
    let resizableProps: React.ComponentProps<typeof ResizableBox>;
    const [innerWidth, setInnerWidth] = useState(window.innerWidth);
    const [innerHeight, setInnerHeight] = useState(window.innerHeight);
    const [width, setWidth] = useState(window.innerWidth * 0.75);

    useEffect(() => {
        let timer: any;
        const listener = () => {
            if (timer) {
                clearTimeout(timer);
            };
            timer = setTimeout(() => {
                setInnerWidth(window.innerWidth);
                setInnerHeight(window.innerHeight);
                if (window.innerWidth * 0.75 < width) {
                    setWidth(window.innerWidth * 0.75);
                }
            }, 100);

        }
        window.addEventListener('resize', listener);

        return () => {
            window.removeEventListener('resize', listener);
        }
    }, []);

    switch (direction) {
        case "horizontal":
            resizableProps = {
                className: 'resize-horizontal',
                maxConstraints: [innerWidth * 0.75, Infinity],
                minConstraints: [innerWidth * 0.2, Infinity],
                height: Infinity,
                width: width,
                resizeHandles: ['e'],
                onResizeStop: (event, data) => {
                    setWidth(data.size.width);
                }
            }
            break;
        case "vertical":
            resizableProps = {
                maxConstraints: [Infinity, innerHeight * 0.9],
                minConstraints: [Infinity, 24],
                height: 300,
                width: Infinity,
                resizeHandles: ['s']
            }
            break;
        default:
            throw new Error(`Unexpected direction=${direction}`);
    }

    return <ResizableBox {...resizableProps}>{children}</ResizableBox>;
};
export default Resizable;