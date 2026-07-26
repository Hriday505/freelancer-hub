import  {Country, State, City} from 'country-state-city'


export function getCountryOption(){


    return Country.getAllCountries().map((country)=> ({

        label:country.name,
        value:country.isoCode,
        countryCode:country.isoCode,
        countryName:country.name 


    }));

}


  export function getStateOption(countryCode:string){

    if(!countryCode) return [];

    return State.getStatesOfCountry(countryCode).map((state)=> ({

        label:state.name,
        value:state.isoCode,
        stateCode:state.isoCode,
        stateName:state.name 

    }))

      
}


export function getcityOption(countryCode:string, stateCode:string){

    if(!countryCode && !stateCode) return [];


    return City.getCitiesOfState(countryCode, stateCode)?.map((city)=>({
   
          label: city.name,
          value: city.name,
          cityName: city.name,

    }))



}