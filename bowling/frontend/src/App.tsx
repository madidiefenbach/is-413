import React, { useEffect, useState } from 'react';
import './App.css';

type Bowler = {
  firstName: string;
  middleInitial?: string | null;
  lastName: string;
  teamName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phoneNumber: string;
};

const Heading: React.FC = () => (
  <header className="app-header">
    <h1>Bowling League Bowlers</h1>
    <p>Listing bowlers on the Marlins and Sharks teams</p>
  </header>
);

type BowlersTableProps = {
  bowlers: Bowler[];
};

const BowlersTable: React.FC<BowlersTableProps> = ({ bowlers }) => (
  <table className="bowlers-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Team</th>
        <th>Address</th>
        <th>City</th>
        <th>State</th>
        <th>Zip</th>
        <th>Phone</th>
      </tr>
    </thead>
    <tbody>
      {bowlers.map((b, index) => (
        <tr key={index}>
          <td>
            {b.firstName} {b.middleInitial && `${b.middleInitial} `}{b.lastName}
          </td>
          <td>{b.teamName}</td>
          <td>{b.address}</td>
          <td>{b.city}</td>
          <td>{b.state}</td>
          <td>{b.zip}</td>
          <td>{b.phoneNumber}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const App: React.FC = () => {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBowlers = async () => {
      try {
        const response = await fetch('http://localhost:5085/api/bowlers');
        if (!response.ok) {
          throw new Error(`Error fetching bowlers: ${response.statusText}`);
        }
        const data: Bowler[] = await response.json();
        setBowlers(data);
      } catch (err: any) {
        setError(err.message ?? 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchBowlers();
  }, []);

  return (
    <div className="app">
      <Heading />
      {loading && <p>Loading bowlers...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <BowlersTable bowlers={bowlers} />}
    </div>
  );
};

export default App;
