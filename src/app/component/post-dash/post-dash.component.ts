import { Component, OnInit } from '@angular/core';
import { IPost } from 'src/app/models/post';
import { SnakbarService } from 'src/app/service/snakbar.service';

@Component({
  selector: 'app-post-dash',
  templateUrl: './post-dash.component.html',
  styleUrls: ['./post-dash.component.scss']
})
export class PostDashComponent implements OnInit {

  postarr ! :IPost[]
  editpostobj!:IPost
  constructor(
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('pArr')){
      this.postarr = JSON.parse(localStorage.getItem('pArr') || '[]')
    }else{
      this.postarr = []
    }
  }

  Addpost(post : IPost){
    this.postarr.push(post)
    localStorage.setItem('pArr', JSON.stringify(this.postarr))
    this.snakbar.OpenSnakbar(`The post whit id ${post.id} is Added successfully!!`)
  }

  getremoveid(id : string){
    let getindex = this.postarr.findIndex((ele) => ele.id === id)
    let post = this.postarr.splice(getindex, 1)
    localStorage.setItem('pArr', JSON.stringify(this.postarr))
    this.snakbar.OpenSnakbar(`The post whit id ${post[0].id} is Removed successfully!!`)
  }

  getEditpost(post : IPost){
    this.editpostobj = post
  }

  updatepost(post : IPost){
    let getindex = this.postarr.findIndex((ele) => ele.id === post.id)
    this.postarr[getindex] = post
    localStorage.setItem('pArr', JSON.stringify(this.postarr))
    this.snakbar.OpenSnakbar(`The post whit id ${post.id} is Updated successfully!!`)
  }
}
