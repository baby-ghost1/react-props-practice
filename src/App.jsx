import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './components/Card'

const jobListings = [
  {
    companyLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    position: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payAmount: "$120,000 / year",
    location: "Mountain View, CA"
  },
  {
    companyLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "2 weeks ago",
    position: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    payAmount: "$60 / hr",
    location: "Seattle, WA"
  },
  {
    companyLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "3 days ago",
    position: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payAmount: "$95,000 / year",
    location: "New York, NY"
  },
  {
    companyLogo: "https://logo.clearbit.com/spotify.com",
    companyName: "Spotify",
    datePosted: "1 week ago",
    position: "Data Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    payAmount: "$80,000 / year",
    location: "Stockholm, Sweden"
  },
  {
    companyLogo: "https://logo.clearbit.com/airbnb.com",
    companyName: "Airbnb",
    datePosted: "4 days ago",
    position: "Mobile App Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    payAmount: "$110 / hr",
    location: "San Francisco, CA"
  }
];




const App = () => {
  return (
    <div className='parent'>
      {jobListings.map(function(elem, idx){

        return <div key={idx}>
          <Card companyName={elem.companyName} companyLogo={elem.companyLogo} datePosted={elem.datePosted} position={elem.position} tag1={elem.tag1} tag2={elem.tag2} payAmount={elem.payAmount} location={elem.location}/>
        </div>
      })}
    </div>
  )
}

export default App