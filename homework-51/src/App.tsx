import { useState } from 'react';
import './App.css';

const MIN = 5;
const MAX = 36;

const generateUniqueNumbers = (count: number, exclude: number[]): number[] => {
    const available: number[] = [];
    for (let i = MIN; i < MAX; i++){
        if (!exclude.includes(i)) {
            available.push(i);
        }
    }

    const result: number[] = [];
    while (result.length < count && available.length > 0){
        const index = Math.floor(Math.random() * available.length);
        result.push(available.splice(index, 1)[0]);
    }

    return [...result].sort((a, b) => a - b);
}

const App = () => {
    const [Numbers, setNumbers] = useState<number[]>([5, 11, 16, 23, 32]);
    const handleClick = () => {
        const newNumbers = generateUniqueNumbers(5, []);
        setNumbers(newNumbers);
    }

    return(
        <div className="App">
            <button type={"button"} onClick={handleClick} className="button-number">Сгенерировать новые числа</button>
            <div className="block-number">{Numbers.map((num, index) => (
                <div key={index} className="number">{num}</div>
            ))}</div>
        </div>
    );
};



export default App
