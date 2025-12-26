import { Avatar, Box, Button, Card, CardContent, CardMedia, Chip, Container, Grid, InputAdornment, Rating, Stack, TextField, Typography } from '@mui/material';
import Header from '../components/Header';
import { useColorScheme } from '@mui/material/styles';
import { useState } from 'react';
import { Search, Star, Timer, TrendingUp } from '@mui/icons-material';
import { NavLink } from 'react-router';

const trendingGames = [
    {
        id: 1,
        title: 'Cyber Nexus 2077',
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=225&fit=crop',
        rating: 4.5,
        reviews: 2847,
        hoursPlayed: 1250000,
        genre: 'RPG'
    },
    {
        id: 2,
        title: 'Stellar Odyssey',
        image: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=400&h=225&fit=crop',
        rating: 4.8,
        reviews: 5241,
        hoursPlayed: 2100000,
        genre: 'Adventure'
    },
    {
        id: 3,
        title: 'Apex Legends',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
        rating: 4.3,
        reviews: 8932,
        hoursPlayed: 5500000,
        genre: 'FPS'
    }
];

const recentReviews = [
    {
        user: 'GamerPro_99',
        game: 'Cyber Nexus 2077',
        rating: 5,
        comment: `Absolutely stunning visuals and engaging storyline. Best RPG I've played this year!`,
        hours: 156
    },
    {
        user: 'CasualPlayer',
        game: 'Stellar Odyssey',
        rating: 4,
        comment: 'Great exploration mechanics but could use better combat system.',
        hours: 42
    }
];

function HomePage() {
    const { mode } = useColorScheme();

    if (!mode) {
        return null;
    }
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <Box className='flex flex-col w-screen h-screen bg-primary overflow-hidden'>
            <Header />
            <Box className='w-100% flex-1 flex-col min-h-0 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
                <Container maxWidth='xl' className='flex-1 flex-col min-h-0 px-4 py-16' >
                    <Box className='text-center mb-12'>
                        <Typography variant='h1' className='text-primary-contrast mb-4'>
                            Track. Rate. Review.
                        </Typography>
                        <Typography variant='subtitle1' className='text-primary-contrast mb-8'>
                            Join the gaming community to share your experiences
                        </Typography>

                        <TextField
                            fullWidth
                            variant='filled'
                            placeholder='Search for games...'
                            value={searchQuery}
                            hiddenLabel
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={`${mode === 'light' ? 'bg-primary-contrast' : 'bg-primary-dark'} max-w-2xl mx-auto`}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <Search />
                                        </InputAdornment>
                                    ),
                                }
                            }}
                        />
                    </Box>

                    <Grid className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-16'>
                        <Card className='bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all'>
                            <CardContent className='text-center py-8'>
                                <Timer className='text-purple-400 text-5xl mx-auto mb-3' />
                                <Typography variant='h3' className='text-primary-contrast mb-2'>50M+</Typography>
                                <Typography variant='body1' className='text-gray-300'>Hours Tracked</Typography>
                            </CardContent>
                        </Card>

                        <Card className='bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all'>
                            <CardContent className='text-center py-8'>
                                <Star className='text-yellow-400 text-5xl mx-auto mb-3' />
                                <Typography variant='h3' className='text-primary-contrast mb-2'>2M+</Typography>
                                <Typography variant='body1' className='text-gray-300'>Game Reviews</Typography>
                            </CardContent>
                        </Card>

                        <Card className='bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all'>
                            <CardContent className='text-center py-8'>
                                <TrendingUp className='text-green-400 text-5xl mx-auto mb-3' />
                                <Typography variant='h3' className='text-primary-contrast mb-2'>500K+</Typography>
                                <Typography variant='body1' className='text-gray-300'>Active Gamers</Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <div className='mb-16'>
                        <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-2'>
                            <TrendingUp className='text-purple-400' />
                            Trending Now
                        </h2>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                            {trendingGames.map(game => (
                                <Card key={game.id} className='bg-white/10 backdrop-blur-md border border-white/20 hover:scale-105 transition-transform cursor-pointer'>
                                    <CardMedia
                                        component='img'
                                        height='200'
                                        image={game.image}
                                        alt={game.title}
                                        className='h-48 object-cover'
                                    />
                                    <CardContent>
                                        <div className='flex justify-between items-start mb-2'>
                                            <h3 className='text-xl font-bold text-white'>{game.title}</h3>
                                            <Chip label={game.genre} size='small' className='bg-purple-600 text-white' />
                                        </div>
                                        <div className='flex items-center gap-2 mb-3'>
                                            <Rating value={game.rating} precision={0.1} readOnly size='small' />
                                            <span className='text-gray-300 text-sm'>({game.reviews})</span>
                                        </div>
                                        <div className='flex items-center gap-2 text-gray-300 text-sm'>
                                            <Timer fontSize='small' />
                                            <span>{(game.hoursPlayed / 1000).toFixed(0)}K hours played globally</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-2'>
                            <Star className='text-yellow-400' />
                            Recent Reviews
                        </h2>
                        <div className='space-y-4'>
                            {recentReviews.map((review, idx) => (
                                <Card key={idx} className='bg-white/10 backdrop-blur-md border border-white/20'>
                                    <CardContent>
                                        <div className='flex items-start gap-4'>
                                            <Avatar className='bg-purple-600'>{review.user[0]}</Avatar>
                                            <div className='flex-grow'>
                                                <div className='flex items-center gap-2 mb-2'>
                                                    <span className='text-white font-semibold'>{review.user}</span>
                                                    <span className='text-gray-400'>reviewed</span>
                                                    <span className='text-purple-400'>{review.game}</span>
                                                </div>
                                                <div className='flex items-center gap-3 mb-2'>
                                                    <Rating value={review.rating} readOnly size='small' />
                                                    <Chip
                                                        label={`${review.hours} hours played`}
                                                        size='small'
                                                        icon={<Timer />}
                                                        className='bg-slate-700 text-white'
                                                    />
                                                </div>
                                                <p className='text-gray-300'>{review.comment}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className='mt-16 text-center'>
                        <Card className='bg-gradient-to-r from-purple-600 to-pink-600 border-none'>
                            <CardContent className='py-12'>
                                <h2 className='text-3xl font-bold text-white mb-4'>
                                    Ready to Start Tracking?
                                </h2>
                                <p className='text-white/90 mb-6 text-lg'>
                                    Join thousands of gamers sharing their experiences
                                </p>
                                <Button
                                    variant='contained'
                                    size='large'
                                    className='bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold'
                                >
                                    <NavLink to='sign-in'>
                                        Create Free Account
                                    </NavLink>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </Container>
            </Box>
        </Box >
    )
}

export default HomePage;
