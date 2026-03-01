import { useState, type FC } from "react";
import { Icons } from "../../shared/constants/icon/icons";
import { Link } from "react-router";

const Header: FC = () => {
    const [open, setOpen] = useState(false)


    function ProfilFunck() {

    }


    return (
        <div className='bg-[#272A30]'>
            <div className='flex justify-end items-end gap-[26px] pt-[26px] pr-[65px]'>
                <Link to='/profil'>
                    <button className=''>
                        <Icons.LanguageIcon />
                    </button>
                    <button className=''>
                        <Icons.SettingsIcon />
                    </button>
                    <button className='' onClick={() => ProfilFunck()} >
                        <Icons.ProfileIcon />
                    </button>
                </Link>
            </div>



        </div>
    );
};
export default Header;
