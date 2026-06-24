import { Component } from "react";
import { Notification } from "./components/Notification";

export class preview extends Component {
    render() {
        return <Notification />;    }
}

export function getPreviewCss() {
    return require("./ui/ToastNotification.css");
}
