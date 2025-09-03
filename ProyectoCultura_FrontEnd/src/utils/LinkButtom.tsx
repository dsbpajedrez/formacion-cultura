import Avatar from "antd/lib/avatar/avatar";
import { FC, MouseEventHandler } from "react";

interface LinkButtonProps {
    name: string;
    icon?: any;
    iconText?: string;
    avatar?: boolean;
    className?: string;
    onClick?: MouseEventHandler<HTMLSpanElement>;
}

export const LinkButton: FC<LinkButtonProps> = ({ name, icon, iconText, avatar, onClick, className }) => {
    const has_icon = icon || iconText;
    const axu_class = ['d-flex justify-content-center align-items-center sabi-link', className].join(' ');
    return (
        <span className={axu_class} onClick={onClick}>
            <span style={{ cursor: 'pointer' }}>{name}</span>
            {has_icon && avatar && (
                <Avatar className="ms-2 text-white" size={28} icon={icon} style={{ backgroundColor: '#1FAEEF' }}>
                    {iconText}
                </Avatar>
            )}
            {has_icon && !avatar && (
                <span className="ms-2" style={{ fontSize: 18 }}>
                    {icon || iconText}
                </span>
            )}
        </span>
    );
};