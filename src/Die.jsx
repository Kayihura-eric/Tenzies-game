export default function Die(props){
    const styles={
        backgroundColor: props.isHeld ? "#59E391" : "white"
    };
    return(
        <button 
        onClick={props.hold}
        style={styles}
        arial-pressed={props.isHeld}
        aria-label={`Value of die ${props.value}, ${props.isHeld ? "held": "not held"} `}
        >
        {props.value}</button>
    )
}