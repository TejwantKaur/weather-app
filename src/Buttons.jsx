import Button from '@mui/material/Button';

export default function Buttons() {
  
  let handleClick = () => {
    console.log("Button clicked")
  }

  return(
    <div>
        <Button variant="contained" color='success'
          onClick={handleClick}>
          Click me</Button>
    </div>
  )
}