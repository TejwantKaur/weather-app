import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({ info }){
    const img_URL = "https://images.unsplash.com/photo-1771250850657-bec0e4322d4a?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    
    // images;
    let cold_URL = "https://images.unsplash.com/photo-1674407866481-a39b2239f771?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    let hot_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=2676&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    let rain_URL = "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    // let info = {
    //     city : "Delhi",
    //     feels_like : 39.96,
    //     humidity : 66,
    //     max_temp : 32.96,
    //     min_temp : 32.05,
    //     temp : 32.96,
    //     weather : "light rain",
    // };

    return (
        <div className="info-box">
            <h1>Weather Info - {info.weather}</h1>

            <div className='card-content'>
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity > 80 ? rain_URL : info.temp > 15 ? hot_URL : cold_URL}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    </Typography>
                    <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
                        <p>Temperature = {info.temp}&deg;C </p>
                        <p>Humidity = {info.humidity}&deg;C </p>
                        <p>Max-Temp = {info.max_temp}&deg;C </p>
                        <p>Min-Temp = {info.min_temp}&deg;C </p>
                        <p>Weather-Feels-Like = {info.feels_like}&deg;C </p>
                    </Typography>
                </CardContent>
                </Card>
            </div>
        </div>
    )
}