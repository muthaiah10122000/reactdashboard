

function App() {
  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Spectra</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>Analytics</li>
          <li>Contacts</li>
          <li>Mail</li>
          <li>Calendar</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <main className="main">
        <div className="topsec">
        <h1>Overview</h1>
        <input className="searchbar" placeholder="Search here ..."></input>
        </div>
        {/* Top cards */}
        <div className="cards">
          <div className="card highlight">
            <p>Profit</p>
            <h2>$12,895.5</h2>
            <span>+14% since last week</span>
          </div>

          <div className="card">
            <p>Sales Report</p>
            <h2>$9,230</h2>
            <span>This week</span>
          </div>

          <div className="card">
            <p>Analytics</p>
            <h2>45K</h2>
            <span>Monthly users</span>
          </div>
        </div>

        {/* Table */}
        <div className="table-box">
        <div className="invoices">
          <h3>Invoices</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Arlene McCoy</td>
                <td>31 Aug</td>
                <td>$3,230</td>
                <td className="paid">Paid</td>
              </tr>
              <tr>
                <td>Jacob Jones</td>
                <td>30 Aug</td>
                <td>$5,630</td>
                <td className="unpaid">Unpaid</td>
              </tr>
              <tr>
                <td>Marvin Butcher</td>
                <td>30 Aug</td>
                <td>$4,230</td>
                <td className="paid">Paid</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div className="card">
            <p>Activity</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
