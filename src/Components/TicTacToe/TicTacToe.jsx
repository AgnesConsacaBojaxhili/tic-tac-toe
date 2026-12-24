import React, { useState, useRef } from 'react'
import './ticTacToe.css'
import x from '/images/X.jpg'
import o from '/images/Circle.png'

let data = ["", "", "", "", "", "", "", "", "", ""]
const TicTacToe = () => {
    let [count, setCount] = useState(0)
    let [lock, setLock] = useState(false)
    let titleRef = useRef(null)
    let toggle = (e, num) => {
        if (lock) {
            return 0
        }
        if (count % 2 === 0) {
            e.target.innerHTML = `<img src='${x}' alt="tag is working" />`
            data[num] = "x"
            setCount(++count)
        }
        else {
            e.target.innerHTML = `<img src='${o}'/>`
            data[num] = "o"
            setCount(++count)
        }
        checkWin()
    }
    const checkWin = () => {
        if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
            won(data[2])
        }
        else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
            won(data[5])
        }
        else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
            won(data[8])
        }
        else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
            won(data[6])
        }
        else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
            won(data[7])
        }
        else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
            won(data[8])
        }
        else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
            won(data[8])
        }
        else if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
            won(data[2])
        }
        else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
            won(data[6])
        }
    }
    const won = (winner) => {
        setLock(true)
        if (winner === 'x') {
           titleRef.current.innerHTML = `Congratulations <img src="${x}" width="40" height="40" alt="X" /> Won`
        } else {
            titleRef.current.innerHTML = `Congratulations <img src="${o}" width="40" height="40" alt="O" /> Won`
        }
    }
    let reset = () => {
        setLock(false)
        setCount(0)
        data.fill("")
        titleRef.current.innerHTML = `<h1>Tic-<span>Tac</span>-toe</h1>`
        document.querySelectorAll('.boxes').forEach(box => {
            box.innerHTML = ""
        })
    }
    return (
        <div className='container'>
            <div className="title" ref={titleRef} style={{ color: 'white' , fontSize: '30px'}}>
                <h1>Tic-<span>Tac</span>-toe</h1>
            </div>
            <div className="board">
                {/* <img src={o} alt="" />
                <img src={x} alt="" /> */}
                <div className="row1">
                    <div className="boxes" onClick={e => toggle(e, 0)}></div>
                    <div className="boxes" onClick={e => toggle(e, 1)}></div>
                    <div className="boxes" onClick={e => toggle(e, 2)}></div>
                </div>
                <div className="row2">
                    <div className="boxes" onClick={e => toggle(e, 3)}></div>
                    <div className="boxes" onClick={e => toggle(e, 4)}></div>
                    <div className="boxes" onClick={e => toggle(e, 5)}></div>
                </div>
                <div className="row3">
                    <div className="boxes" onClick={e => toggle(e, 6)}></div>
                    <div className="boxes" onClick={e => toggle(e, 7)}></div>
                    <div className="boxes" onClick={e => toggle(e, 8)}></div>
                </div>

            </div>
            <button className="reset" onClick={reset}>Reset</button>
        </div>
    )
}

export default TicTacToe
