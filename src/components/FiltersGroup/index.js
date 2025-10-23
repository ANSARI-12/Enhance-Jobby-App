import {BsSearch} from 'react-icons/bs'
import ProfileDetails from '../ProfileDetails'
import './index.css'

const locationList = [
  {label: 'Hyderabad', locationId: 'Hyderabad'},
  {label: 'Delhi', locationId: 'Delhi'},
  {label: 'Bangalore', locationId: 'Bangalore'},
  {label: 'Chennai', locationId: 'Chennai'},
  {label: 'Mumbai', locationId: 'Mumbai'},
]

const FiltersGroup = props => {
  const {
    changeSearchInput,
    getJobs,
    searchInput,
    employmentTypesList,
    salaryRangesList,
    changeSalary,
    changeEmployeeList,
    changeLocationList,
  } = props

  const onChangeSearchInput = event => {
    changeSearchInput(event)
  }

  const onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      getJobs()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        placeholder="Search"
        value={searchInput}
        onChange={onChangeSearchInput}
        onKeyDown={onEnterSearchInput}
      />
      <button type="button" onClick={getJobs} data-testid="searchButton">
        <BsSearch />
      </button>
    </div>
  )

  const renderTypeOfEmployment = () => (
    <div>
      <h1>Type of Employment</h1>
      <ul>
        {employmentTypesList.map(type => (
          <li key={type.employmentTypeId}>
            <input
              type="checkbox"
              id={type.employmentTypeId}
              value={type.employmentTypeId}
              onChange={e => changeEmployeeList(e.target.value)}
            />
            <label htmlFor={type.employmentTypeId}>{type.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderSalaryRange = () => (
    <div>
      <h1>Salary Range</h1>
      <ul>
        {salaryRangesList.map(salary => (
          <li key={salary.salaryRangeId}>
            <input
              type="radio"
              id={salary.salaryRangeId}
              name="salary"
              onChange={() => changeSalary(salary.salaryRangeId)}
            />
            <label htmlFor={salary.salaryRangeId}>{salary.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderLocationFilter = () => (
    <div>
      <h1>Location</h1>
      <ul>
        {locationList.map(location => (
          <li key={location.locationId}>
            <input
              type="checkbox"
              id={location.locationId}
              value={location.locationId}
              onChange={e => changeLocationList(e.target.value)}
            />
            <label htmlFor={location.locationId}>{location.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      <ProfileDetails />
      <hr />
      {renderTypeOfEmployment()}
      <hr />
      {renderSalaryRange()}
      <hr />
      {renderLocationFilter()}
    </div>
  )
}

export default FiltersGroup
