import workshops from "../workshops";
import WorkshopCard from "./WorkshopCard";
function WorkshopList({onSelectWorkshop}){
return (
    <div>
{workshops.map((workshop)=>(
<WorkshopCard key={workshop.id} 
workshop={workshop}
 onSelectWorkshop={onSelectWorkshop}
 ></WorkshopCard>

))}
</div>
)

}
export default WorkshopList;