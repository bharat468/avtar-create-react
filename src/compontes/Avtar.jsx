function Avtar({ avtars, handleDelete }) {
  return (
    <div id='avatars'>
      {avtars.map((obj) => {
        return <p key={obj.id}>
          <span onClick={() => handleDelete(obj.id)}>&times;</span>
          {obj.avatar}</p>
      })}
    </div>
  )
}

export default Avtar
