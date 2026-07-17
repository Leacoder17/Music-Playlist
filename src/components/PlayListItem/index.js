const PlayListItem = props => {
  const {playlistDetails, onDeleteButton} = props
  const {imageUrl, name, genre, duration, id} = playlistDetails

  const onClickedDeleteBtn = () => {
    onDeleteButton(id)
  }

  return (
    <li>
      <div>
        <img src={imageUrl} alt="track" />
        <div>
          <p>{name}</p>
          <p>{genre}</p>
        </div>
      </div>
      <div>
        <p>{duration}</p>
        <button type="button" onClick={onClickedDeleteBtn} data-testid="delete">
          Delete
        </button>
      </div>
    </li>
  )
}

export default PlayListItem
