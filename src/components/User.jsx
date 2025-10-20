import PropTypes from 'prop-types';

export const User = ({ user = {} }) => {
  return (
    <>
      <div key={user.id} className="user-card">
        <img src={user.photoUrl} alt={user.name} className="user-photo" />
        <h3 className="user-name">{user.name}</h3>
        <p className="user-phone"> {user.phone}</p>
        <p className="user-email"> {user.email}</p>
        <p className="user-address"> {user.address}</p>
        <p className="user-age"> Edad: {user.age}</p>
        <span className="user-id">ID: {user.id}</span>
      </div>
    </>
  );
};

User.propTypes = {
  user: PropTypes.object.isRequired,
};

User.defaultProps = {
  user: {},
};
