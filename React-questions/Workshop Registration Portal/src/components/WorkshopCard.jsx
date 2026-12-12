function WorkshopCard({workshop, onSelectWorkshop}){
return (
    <div>
      <h2>{workshop.title}</h2>
      <p>Instructor: {workshop.instructor}</p>
      <p>Duration: {workshop.duration}</p>
      <p>Level: {workshop.level}</p>
      <p>Available Seats: {workshop.availableSeats}</p>
     <button onClick={() => {
  console.log("Clicked workshop:", workshop);
  onSelectWorkshop(workshop);
}}>
  View Details
</button>
      
    </div>
)
};
export default WorkshopCard;