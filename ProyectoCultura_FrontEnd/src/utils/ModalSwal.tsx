
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';



export const swal = withReactContent(
    Swal.mixin({
        customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-outline-primary',
            denyButton: 'btn btn-outline-primary',
            title: 'font-family-Monserrat-SemiBold font-size-22px font-color-29740B',
            container: 'font-family-Monserrat-Regular'
        },
        backdrop: 'rgba(75, 100, 59, 0.62)',
    })
);



export const swal_warning = withReactContent(
    Swal.mixin({
        icon: 'warning',
        customClass: {
            popup: 'warning',
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-outline-primary',
            denyButton: 'btn btn-outline-primary',
            title: 'font-family-Monserrat-SemiBold'
        },
        backdrop: 'rgba(149, 118, 70, 0.75)',
    })
);


export const swal_success = withReactContent(
    Swal.mixin({
        // icon: 'success',
        customClass: {
            popup: 'success',
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-outline-primary',
            denyButton: 'btn btn-outline-primary',
        },
        backdrop: 'rgba(75 ,100 ,59,0.75)',
    })
);


