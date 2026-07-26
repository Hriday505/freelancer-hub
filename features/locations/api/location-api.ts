type Apiresponse<T> = {

    success: boolean,
    data:T,
    message?:string,
    

}

export type CountryOption = {
  label: string;
  value: string;
  countryCode: string;
  countryName: string;
};

export type StateOption = {
  label: string;
  value: string;
  stateCode: string;
  stateName: string;
};

export type CityOption = {
  label: string;
  value: string;
  cityName: string;
};


async function  fetchJson<T>(url:string):Promise <T>{


    const response = await fetch(url);

    const result =(await response.json()) as Apiresponse<T>;

    if(!response.ok || !result.success){


        throw new Error(result.message || 'request failed')
    }


    return result.data;



}



export function getcountries(){


    return fetchJson<CountryOption[]>("/api/locations/country")


}



export function getstates(countryCode:string){


    return fetchJson<StateOption[]>(`/api/locations/state?countryCode=${countryCode}`)
}


export function getcities(countryCode:string , stateCode:string){


  return fetchJson<CityOption[]>(`/api/locations/city?countryCode=${countryCode}&stateCode=${stateCode}`)

}