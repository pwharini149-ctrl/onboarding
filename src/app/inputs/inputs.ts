import { Component } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-inputs',
  standalone: false,
  templateUrl: './inputs.html',
  styleUrls: ['./inputs.css']
})
export class Inputs {
  availableKeys = ['Brand', 'EAN', 'UPC', 'ISBN', 'Model Number', 'Part Number', 'Matching Part Number', 'Shingle Title', 'Simple Title', 'Model Name', 'Catalog Number'];
  RIavailableKeys = ['Brand', 'EAN', 'Model', 'Title', 'Color', 'Size', 'Gender (T2S)', 'Gender (S2T)', 'IPQ Matcher', 'Product Condition Matcher', 'IPQ TextMatcher'];
  afm_selectedKeys: string[] = [];
  ri_selectedKeys: string[] = [];
  websiteUrl: string = '';
  compname: string = '';
  xpath: string = '';
  res: any = {};
  res1: any = {};
  loading: boolean = false;
  ri_loading: boolean = false;

  constructor(private service: Api) { }

  toggleKey(key: string, event: any) {
    if (event.checked) {
      if (!this.afm_selectedKeys.includes(key)) this.afm_selectedKeys.push(key);
    } else {
      this.afm_selectedKeys = this.afm_selectedKeys.filter(k => k !== key);
    }
  }
  toggleKey1(key: string, event: any) {
    if (event.checked) {
      if (!this.ri_selectedKeys.includes(key)) this.ri_selectedKeys.push(key);
    } else {
      this.ri_selectedKeys = this.ri_selectedKeys.filter(k => k !== key);
    }
  }

  onSubmit(event?: Event) {
    if (event) event.preventDefault();

    const payload = {
      search_keys: this.afm_selectedKeys,
      match_keys: this.ri_selectedKeys,
      website_url: this.websiteUrl,
      Comp_name: this.compname,
      Search_xpath: this.xpath
    };
    console.log('Payload:', payload);

    this.loading = true;
    this.ri_loading = true; // show progress bar
    this.res = null;     // clear previous response
    this.res1 = null;
    this.service.AFMData(payload).subscribe({
      next: (response) => {
        this.res = response;
        console.log('Response:', response);
        this.loading = false; // hide progress bar
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false; // hide progress bar
      }
    });
    // clear previous response

    this.service.RIData(payload).subscribe({
      next: (response) => {
        this.res1 = response;
        console.log('Response:', response);
        this.ri_loading = false; // hide progress bar
      },
      error: (err) => {
        console.error('Error:', err);
        this.ri_loading = false; // hide progress bar
      }
    });
  }

  onSubmitAFM(event?: Event) {
    if (event) event.preventDefault();

    const payload = {
      search_keys: this.afm_selectedKeys,
      website_url: this.websiteUrl,
      Comp_name: this.compname,
      Search_xpath: this.xpath
    };
    console.log('Payload:', payload);

    this.loading = true; // show progress bar
    this.res = null;     // clear previous response

    this.service.AFMData(payload).subscribe({
      next: (response) => {
        this.res = response;
        console.log('Response:', response);
        this.loading = false; // hide progress bar
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false; // hide progress bar
      }
    });
  }
  onSubmitRI(event?: Event) {
    if (event) event.preventDefault();

    const payload = {
      match_keys: this.ri_selectedKeys,
      website_url: this.websiteUrl,
      Comp_name: this.compname,
      Search_xpath: this.xpath
    };
    console.log('Payload:', payload);

    this.loading = true; // show progress bar
    this.res1 = null;     // clear previous response

    this.service.RIData(payload).subscribe({
      next: (response) => {
        this.res1 = response;
        console.log('Response:', response);
        this.loading = false; // hide progress bar
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false; // hide progress bar
      }
    });
  }
}