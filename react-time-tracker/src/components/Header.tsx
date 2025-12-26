import { AppBar, Box, Button, styled, Switch, Toolbar, useColorScheme } from "@mui/material";
import LightModeIcon from '@mui/icons-material/LightMode';
import ModeNightIcon from '@mui/icons-material/ModeNight';
import { NavLink } from "react-router";

const MaterialUISwitch = styled(Switch)(() => ({
    width: 62,
    height: 32,
    padding: 7,
    '& .MuiSwitch-switchBase': {
        margin: 1,
        padding: 0,
        transform: 'translateX(4px)',
        '&.Mui-checked': {
            transform: 'translateX(32px)',
            '& + .MuiSwitch-track': {
            },
        },
    },
    '& .MuiSwitch-thumb': {
        width: 32,
        height: 32,
    },
}));


function Header() {
    const { mode, setMode } = useColorScheme();

    const changeColorScheme = (event: React.ChangeEvent<HTMLInputElement>) => {
        setMode(event.target.checked ? 'dark' : 'light');
    }

    return (
        <AppBar position='static' color="transparent" className="bg-secondary">
            <Toolbar>
                <MaterialUISwitch
                    className='ml-auto'
                    color='primary'
                    checked={mode === 'dark'}
                    onChange={changeColorScheme}
                    icon={<Box className='p-1 bg-primary-dark rounded-full '>
                        <LightModeIcon fontSize='small' />
                    </Box>}
                    checkedIcon={<Box className='p-1 bg-primary-dark rounded-full '>
                        <ModeNightIcon fontSize='small' className="text-neutral-50" />
                    </Box>} />
                <Button className='ml-2 typography-h6 ' variant="text">
                    <NavLink to='/sign-in'>Sign in</NavLink>
                </Button>
            </Toolbar>
        </AppBar>
    )
}

export default Header;
