function ActivityItem(props) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {props.activity}

      <button
        onClick={props.onDelete}
        style={{
          marginLeft: "10px",
          padding: "5px 10px",
        }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;