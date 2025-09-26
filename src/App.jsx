import { useEffect, useState } from "react";

let data = [
    {
        id: 1,
        title: "What is the time complexity of binary search?",
        value1: "O(n)",
        value2: "O(log n)",
        value3: "O(n²)",
        value4: "O(1)",
        value: "O(log n)",
        name: "ques1",
    },
    {
        id: 2,
        title: "Which data structure uses FIFO order?",
        value1: "Stack",
        value2: "Queue",
        value3: "Tree",
        value4: "Graph",
        value: "Queue",
        name: "ques2"
    },
    {
        id: 3,
        title: "What does the '*' operator mean in C?",
        value1: "Address",
        value2: "Pointer",
        value3: "Multiply",
        value4: "Dereference",
        value: "Dereference",
        name: "ques3"
    },
    {
        id: 4,
        title: "Which of the following is a linear data structure?",
        value1: "Stack",
        value2: "Tree",
        value3: "Graph",
        value4: "Hash Table",
        value: "Stack",
        name: "ques4"
    },
    {
        id: 5,
        title: "In C++, which keyword is used to define a class?",
        value1: "object",
        value2: "define",
        value3: "class",
        value4: "struct",
        value: "class",
        name: "ques5"
    },
    {
        id: 6,
        title: "What is the default return type of main() in C?",
        value1: "int",
        value2: "void",
        value3: "float",
        value4: "char",
        value: "int",
        name: "ques6"
    },
    {
        id: 7,
        title: "Which of the following sorts is a comparison-based sort?",
        value1: "Counting sort",
        value2: "Radix sort",
        value3: "Merge sort",
        value4: "Bucket sort",
        value: "Merge sort",
        name: "ques7"
    },
    {
        id: 8,
        title: "Which data structure is used for implementing recursion?",
        value1: "Queue",
        value2: "Stack",
        value3: "Linked List",
        value4: "Array",
        value: "Stack",
        name: "ques8"
    },
    {
        id: 9,
        title: "Which symbol is used for single-line comments in C++?",
        value1: "//",
        value2: "/* */",
        value3: "#",
        value4: "<!-- -->",
        value: "//",
        name: "ques9"
    },
    {
        id: 10,
        title: "In C, which function is used to read input from the user?",
        value1: "scanf()",
        value2: "input()",
        value3: "gets()",
        value4: "cin",
        value: "scanf()",
        name: "ques10"
    },
    {
        id: 11,
        title: "Which of the following is used to create a dynamic array in C++?",
        value1: "malloc()",
        value2: "realloc()",
        value3: "new",
        value4: "calloc()",
        value: "new",
        name: "ques11"
    },
    {
        id: 12,
        title: "Which is the best case time complexity of bubble sort?",
        value1: "O(n)",
        value2: "O(n log n)",
        value3: "O(n²)",
        value4: "O(log n)",
        value: "O(n)",
        name: "ques12"
    },
    {
        id: 13,
        title: "Which header file is required for printf() in C?",
        value1: "<conio.h>",
        value2: "<iostream>",
        value3: "<stdio.h>",
        value4: "<stdlib.h>",
        value: "<stdio.h>",
        name: "ques13"
    },
    {
        id: 14,
        title: "What does STL stand for in C++?",
        value1: "Standard Type List",
        value2: "Standard Template Library",
        value3: "Simple Template Library",
        value4: "Static Type List",
        value: "Standard Template Library",
        name: "ques14"
    },
    {
        id: 15,
        title: "Which of these is a valid loop in C?",
        value1: "do until",
        value2: "foreach",
        value3: "loop while",
        value4: "while",
        value: "while",
        name: "ques15"
    },
    {
        id: 16,
        title: "In a linked list, what does each node contain?",
        value1: "Only data",
        value2: "Only pointer",
        value3: "Data and pointer",
        value4: "Key only",
        value: "Data and pointer",
        name: "ques16",
    },
    {
        id: 17,
        title: "Which memory allocation is used by malloc() in C?",
        value1: "Stack",
        value2: "Heap",
        value3: "Queue",
        value4: "Static",
        value: "Heap",
        name: "ques17"
    },
    {
        id: 18,
        title: "What is the worst case time complexity of quicksort?",
        value1: "O(n log n)",
        value2: "O(n²)",
        value3: "O(n)",
        value4: "O(log n)",
        value: "O(n²)",
        name: "ques18"
    },
    {
        id: 19,
        title: "Which of the following is a recursive data structure?",
        value1: "Stack",
        value2: "Queue",
        value3: "Linked List",
        value4: "Tree",
        value: "Tree",
        name: "ques19"
    },
    {
        id: 20,
        title: "In C++, which of the following is used to handle exceptions?",
        value1: "throw",
        value2: "try-catch",
        value3: "catch",
        value4: "All of the above",
        value: "All of the above",
        name: "ques20"
    }
]
const Quiz = () => {
    const [currentdata, setcurrentdata] = useState([]);
    const [res, setValue] = useState([]);
    let [count, setcount] = useState(0);
    const checkFunc = () => {
        data.forEach((item) => {
            if (res[item.id] == item.value) {
                setcount(++count);
            }
        })
        alert(`Crongratulation ! your result is ${count}`)
    }
    const setres = (id, value) => {
        setValue({ ...res, [id]: value });
    }
    useEffect(() => {
        setcurrentdata(data);
    }, []);

    return (
        <div className="main-body">
            <h1>-:- Quiz: DSA ,C and C++ -:-</h1>
            {
                currentdata.map((item) => {
                    return (
                        <div className="boxs">
                            <p>{item.id}. {item.title}</p>
                            <input
                                type="radio"
                                className="radio"
                                name={item.name}
                                onChange={(e) => setres(item.id, e.target.value)}
                                value={item.value1}
                            />
                            {item.value1}
                            <br />
                            <input
                                type="radio"
                                className="radio"
                                onChange={(e) => setres(item.id, e.target.value)}
                                name={item.name}
                                value={item.value2}
                            />
                            {item.value2}
                            <br />
                            <input
                                type="radio"
                                className="radio"
                                onChange={(e) => setres(item.id, e.target.value)}
                                name={item.name}
                                value={item.value3}
                            />
                            {item.value3}
                            <br />
                            <input
                                type="radio"
                                className="radio"
                                onChange={(e) => setres(item.id, e.target.value)}
                                name={item.name}
                                value={item.value4}
                            />
                            {item.value4}
                            <br />
                        </div>
                    )
                })
            }
            <button
                className="submitbtn"
                onClick={checkFunc}
            >
                Submit
            </button>
            <h2>Result : {count} / {currentdata.length}</h2>
        </div>
    )
}
export default Quiz;