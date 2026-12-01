
function RepoCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <p>Language: {props.language}</p>
    </div>
  )
}

export default RepoCard
