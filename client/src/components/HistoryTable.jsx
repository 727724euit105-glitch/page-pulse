export default function HistoryTable({ history }) {

  return (

    <div>

      <h2>Recent Audits</h2>

      <table border="1">

        <thead>

          <tr>

            <th>URL</th>
            <th>Status</th>
            <th>Time</th>

          </tr>

        </thead>

        <tbody>

          {history.map((item) => (

            <tr key={item._id}>

              <td>{item.url}</td>

              <td>{item.status}</td>

              <td>{item.responseTime} ms</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}