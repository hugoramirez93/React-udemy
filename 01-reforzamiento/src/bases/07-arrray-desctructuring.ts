// const characterNames = ['Goku','Vegeta','trunks'];

// const [,,trunks] = characterNames;

// console.log({trunks});

// const returnsArrayFn = () => {
//    return ['ABC', 123] as const;
// }

// const [letters, numbers] = returnsArrayFn();

// console.log(letters, numbers);



// TAREA MIO

// const useState = () => {
//    return ["Gohan"] as const;
// };

// const [name, setName] = useState();

// console.log(name, setName);

// TAREA
const useState = (value: string) => {
	return [
		value,
		(newValue: string) => {
			console.log(newValue);
		},
	] as const;
};

const [name, setName] = useState("Goku");
console.log(name);
setName("Vegeta");
