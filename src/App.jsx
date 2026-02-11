
import Card from './components/Card'
const App = () => {
  const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.n88YST6uWVmxm3qHbhzUnAHaHa?pid=Api&P=0&h=180",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: 35, // dollars per hour
    location: "Mumbai, India"
  },
  {
    id: 2,
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?pid=Api&P=0&h=180",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: 55,
    location: "Bangalore, India"
  },
  {
    id: 3,
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.7IgX6OczyQrC3djWBE8xnwHaHa?pid=Api&P=0&h=180",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.n-qBGTTsnFyAFEnTIMj3hwHaHa?pid=Api&P=0&h=180",
    companyName: "Infosys",
    datePosted: "2 days ago",
    post: "Java Developer",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: 20,
    location: "Pune, India"
  },
  {
    id: 5,
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.PWb0ottxUtR1QhSE8nS67gHaHa?pid=Api&P=0&h=180",
    companyName: "TCS",
    datePosted: "4 days ago",
    post: "React Developer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: 30,
    location: "Chennai, India"
  },
  {
    id: 6,
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.hUZyIUCLXVjNGOKBJQcwZwHaEK?pid=Api&P=0&h=180",
    companyName: "Accenture",
    datePosted: "6 days ago",
    post: "UI/UX Designer",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: 25,
    location: "Mumbai, India"
  },
  {
    id: 7,
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.5MoH8qTW_swxJ-jDBlOd8QHaFj?pid=Api&P=0&h=180",
    companyName: "Meta",
    datePosted: "1 day ago",
    post: "Full Stack Developer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Remote, India"
  },
  {
    id: 8,
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.JFmuUQbJLlVGrlMmamLZHgHaHa?pid=Api&P=0&h=180",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "DevOps Engineer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Bangalore, India"
  },
  {
    id: 9,
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.6eF9vIFIzu-eVMuWWp6BAwHaE8?pid=Api&P=0&h=180",
    companyName: "Zoho",
    datePosted: "5 days ago",
    post: "Python Developer",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: 28,
    location: "Coimbatore, India"
  },
  {
    id: 10,
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.5-Q9KiXw4U257C2AzHflswHaEK?pid=Api&P=0&h=180",
    companyName: "Startup Hub",
    datePosted: "2 weeks ago",
    post: "Intern Web Developer",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: 15,
    location: "Mumbai, India"
  }
 ];
  console.log(jobOpenings);

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,index){
        return <Card key={index} brandlogo={elem.brandLogo}company={elem.companyName} date={elem.datePosted} post={elem.post} tag1={elem.tag} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
      })}
    </div>
  )
}

export default App