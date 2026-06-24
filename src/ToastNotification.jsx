import { Notification } from "./components/Notification";

export default function ToastNotification({
    autoCloseContainer,
    autoCloseNotification,
    className: classNameProp,
    closeButton,
    closeOnClick,
    draggable,
    draggablePercent,
    hideProgressBar,
    newestOnTop,
    notificationText: notificationTextProp,
    onCloseAction,
    onShowAction,
    pauseOnFocusLoss,
    pauseOnHover,
    position: positionProp,
    rtl,
    showNotification,
    transition
}) {
    // Set position of the toast message
    let position = 'bottom-center';
    if (positionProp === 'topLeft') {
        position = 'top-left';
    } else if (positionProp === 'topRight') {
        position = 'top-right';
    } else if (positionProp === 'topCenter') {
        position = 'top-center';
    } else if (positionProp === 'bottomRight') {
        position = 'bottom-right';
    } else if (positionProp === 'bottomLeft') {
        position = 'bottom-left';
    }

    const executeShowAction = () => {
        showNotification.setValue(false);
        // Execute the on show action if needed
        if (onShowAction && onShowAction.canExecute) {
            onShowAction.execute();
        }
    };

    const executeCloseAction = () => {
        // Execute the on close action if needed
        if (onCloseAction && onCloseAction.canExecute) {
            onCloseAction.execute();
        }
    };

    let autoClose = 5000;
    // If autoClose is set on a specific notification, use this value, else use value set on container
    if (typeof autoCloseNotification === 'undefined') {
        autoClose = autoCloseContainer;
    } else {
        autoClose = parseInt(autoCloseNotification.displayValue, 0);
    }
    // If autoclose is 0, set to false, then user has to close message himself
    if (autoClose === 0) {
        autoClose = false;
    }

    // Get className and notificationText, can both be empty
    const notificationText = typeof notificationTextProp === 'undefined' ? '' : notificationTextProp.value;
    const className = typeof classNameProp === 'undefined' ? undefined : classNameProp.value;

    return <Notification 
        showNotification={showNotification}
        position={position}
        autoClose={autoClose}
        closeButton={closeButton === false ? false : undefined}
        closeOnClick={closeOnClick}
        draggable={draggable}
        draggablePercent={draggablePercent}
        notificationText={notificationText}
        className={className}
        transition={transition}
        hideProgressBar={hideProgressBar}
        pauseOnHover={pauseOnHover}
        pauseOnFocusLoss={pauseOnFocusLoss}
        rtl={rtl}
        newestOnTop={newestOnTop}
        onShowAction={executeShowAction}
        onCloseAction={executeCloseAction}
    />;
}
