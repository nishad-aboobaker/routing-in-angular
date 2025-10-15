import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomepageComponent } from './homepage/homepage.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { HeaderComponent } from './header/header.component';
import { LoginSuccessComponent } from './login-success/login-success.component';
import { RouterModule, Routes } from '@angular/router';
import { PagenofoundComponent } from './pagenofound/pagenofound.component';
import { ProductpageComponent } from './productpage/productpage.component';
import { HttpClientModule } from '@angular/common/http';
import { ProductDetailsPageComponent } from './product-details-page/product-details-page.component';




const appRoute:Routes=[
  {path:"",redirectTo:"Home", pathMatch:"full"},
  {path:"Home", component: HomepageComponent },
  {path:"Login", component: LoginPageComponent },
  {path:"Sucess", component: LoginSuccessComponent },
  {path:"Product", component: ProductpageComponent },
  {path:"**", component: PagenofoundComponent }
]

@NgModule({
  declarations: [
    AppComponent,
    HomepageComponent,
    LoginPageComponent,
    HeaderComponent,
    LoginSuccessComponent,
    PagenofoundComponent,
    ProductpageComponent,
    ProductDetailsPageComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule.forRoot(appRoute),
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
