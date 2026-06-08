export default function StatBar({label, value, color}) {
    return(
        <div className="stat-container">
            <h3 className="stat-label">{label}: {value}%</h3>

            <div className="bar-background">

            </div>

            <div 
            className="bar-fill"
            style = {{ width: `${value}%`, backgroundColor: color }}
            >

            </div>
        </div>
    )
}