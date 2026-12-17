import '../css/Container.css'

function Container(props){
    return(<ul className="TodoList">{props.children}</ul>);
}
export {Container}