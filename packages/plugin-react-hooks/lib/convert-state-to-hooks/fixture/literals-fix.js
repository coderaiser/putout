export default class A extends Component {
    constructor() {
        const [count, setCount] = useState(0);
        const [name, setName] = useState('');
        const [title, setTitle] = useState('hello');
        const [list, setList] = useState([]);
    }
    
    reset() {
        setCount(0);
        setName('');
    }
}
