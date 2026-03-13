export default function Todo({todo}) {

    const{title} =todo;
    
    return (
        <div className="card">
            <h4>{title}</h4>
        </div>
    )
}