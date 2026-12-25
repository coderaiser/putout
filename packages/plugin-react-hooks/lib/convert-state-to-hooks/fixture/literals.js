export default class A extends Component {
    constructor() {
        this.state = {
            count: 0,
            name: '',
            title: 'hello',
            list: [],
        };
    }
    
    reset() {
        this.setState({
            count: 0,
            name: '',
        });
    }
}
