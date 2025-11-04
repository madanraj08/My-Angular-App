import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { TestbuttonComponent } from './testbutton/testbutton.component';
import { DataEntryComponent } from './data-entry/data-entry.component';

export const routes: Routes = [
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'contact',
        component: ContactComponent
    },
    {
        path: 'testbtn',
        component: TestbuttonComponent
    },
    {
        path: 'de',
        component: DataEntryComponent
    }
];
