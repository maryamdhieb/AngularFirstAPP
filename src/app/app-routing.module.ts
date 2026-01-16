import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberFormComponent } from './member-form/member-form.component';
import { MemberComponent } from './member/member.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ArticlesComponent } from './articles/articles.component';
import { ToolsComponent } from './tools/tools.component';
import { EventsComponent } from './events/events.component';
import { LoginComponent } from './login/login.component';

const routes: Routes = [
  {path:'login',pathMatch:'full',component:LoginComponent},
  {path:'',pathMatch:'full',redirectTo:'/login'},
  {path :'create' , component : MemberFormComponent},
  {path : 'member', pathMatch : 'full' , component : MemberComponent},
  {path : 'delete/:id', pathMatch : 'full' , component : MemberComponent},
  {path : 'dashboard' , pathMatch : 'full' , component:DashboardComponent},
  {path : 'articles' , pathMatch:'full', component:ArticlesComponent},
  {path :'tools' , pathMatch:'full', component:ToolsComponent},
  {path :'events' , pathMatch:'full', component:EventsComponent},
  {path :'edit/:id' , pathMatch : 'full' , component : MemberFormComponent},
  {path :'**' , component : MemberComponent},



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
