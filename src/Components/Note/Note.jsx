import "./Note.css"
function Note ({paraghraph , text} ){
    return <>
    <div className="note">
        <p>{paraghraph}</p>
        <h2>{text}</h2>
    </div>
    </>
}
export default Note