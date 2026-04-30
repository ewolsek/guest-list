import { useEffect, useState } from "react";
import { getGuests, getGuest } from "./guest"

export default function App() {
  const [guestId, setGuestId] = useState(null);
  return(
    <>
    <h1>Guest List</h1>
    <GuestList setGuestListId = {setGuestId} />
    <GuestDetails guestId= {guestId} />
    </>
  );
}

function GuestList ({ setGuestId }) {
  const [guests, setGuests] = useState ([]);
  useEffect (() => {
    const syncGuests = async () => {const data = await getGuests (); 
      setGuests (data); 
    }; 
    syncGuests ();
  }, []);
  
  return (
    <ul className="GuestList">
      {guests.map ((guest) => (
        <li key={guest.id} onClick={() => setGuestId(guest.id)}>
          {guest.name} #{guest.id}
          </li>
      ))}
    </ul>
  );
}

function GuestDetails ({ guestId }) {
  const [guest, setGuest] = useState(null);
  
  useEffect (() => {
    const syncGuest = async () => {if (!guestId)
      return 
      const data = await getGuest(guestId);
      setGuest(data);
    }
    syncGuest ()
  }, [guestId]);
  if (!guest) {
    return <p>Select a guest for more info</p>;
  }
  
  return (
    <article className="guest">
      <h2>
        {guest.name} #{guest.id}
        </h2>
      <p>{guest.description}</p>
      </article>
  );
}