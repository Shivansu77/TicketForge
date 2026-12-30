
import {useState, type ChangeEvent,type SubmitEvent} from 'react'


const CreateEvent = () => {
    const [Form,setForm] = useState({title:"",description:"",date:"",location:"",priceCents:"",status:""});

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>)=>{
        setForm({...Form,[e.target.name]:e.target.value});
    }
    const handleSubmit = async(e: SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();

        try{
            const response = await fetch("http://localhost:8000/events/createEvent",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(Response),
            });
            const data = await response.json().catch(() => null);
            if (!response.ok) {
                console.log(data?.message);
                return;
            }
        }catch(err){
            console.error(err);
        }
        
    }

  const inputClass =
    "w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-black focus:outline-none";
  const labelClass = "flex flex-col gap-1 text-sm font-medium text-gray-700";

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-md">
        <h1 className="mb-6 text-center text-xl font-semibold text-gray-900">Create Event</h1>

        <form className="flex flex-col gap-4" >
          <label className={labelClass}>
            Title
            <input name="title" type="text" placeholder="Event title" className={inputClass} value={Form.title} onChange={handleChange}/>
          </label>

          <label className={labelClass}>
            Description
            <textarea name="description" rows={4} placeholder="About the event" className={inputClass} value={Form.description} onChange={handleChange}/>
          </label>

          <label className={labelClass}>
            Date
            <input name="date" type="date" className={inputClass} value={Form.date} onChange={handleChange}/>
          </label>

          <label className={labelClass}>
            Location
            <input name="location" type="text" placeholder="Event location" className={inputClass} value={Form.location} onChange={handleChange}/>
          </label>

          <label className={labelClass}>
            Price (in cents)
            <input name="priceCents" type="number" min="0" step="1" placeholder="49900" className={inputClass} value={Form.priceCents} onChange={handleChange} />
          </label>

            <label className={labelClass}>
            Status
            <select name="status" className={inputClass} value={Form.status} onChange={handleChange}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
            </select>
            </label>

          <button type="submit" className="rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-800">
            Create Event
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;